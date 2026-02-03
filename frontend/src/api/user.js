import request from '@/utils/request'

// 示例1：获取用户列表
export const getUserList = () => {
  return request({
    url: '/api/users', // 匹配json-server的users端点
    method: 'get'
  })
}

// 示例2：登录（POST请求）
export const login = (data) => {
  return request({
    url: '/api/login',
    method: 'post',
    data
  })
}

// 示例3：获取商品详情（带参数）
export const getGoodsDetail = (id) => {
  return request({
    url: `/api/goods/${id}`,
    method: 'get'
  })
}